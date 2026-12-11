"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DateField } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { Controller, Path, Resolver, useForm } from "react-hook-form"; // 'useForm' MUSÍ být z react-hook-form
import { z } from "zod";
import DateProvider from "./DateProvider";
import { TAddressDetail } from "./adress";
import NaseptavacObceRuian from "./NaseptavacObceRuian";

function majiShodu(poleA: string[], poleB: string[]) {
  const lenA = poleA?.length ?? 0;
  const lenB = poleB?.length ?? 0;
  if (lenA === 0 || lenB === 0) return false;

  if (lenA * lenB < 400) {
    for (let i = 0; i < lenA; i++) {
      const val = poleA[i];
      for (let j = 0; j < lenB; j++) {
        if (val === poleB[j]) return true;
      }
    }
    return false;
  }
  const [kratsi, delsi] = lenA <= lenB ? [poleA, poleB] : [poleB, poleA];
  const set = new Set(kratsi);
  for (let i = 0; i < delsi.length; i++) {
    if (set.has(delsi[i])) return true;
  }
  return false;
}

// 1. Zpřesníme generické omezení T
interface AutoFormProps<T extends z.ZodObject<any>> {
  schema: T;
  zobrazitPole: (keyof T["shape"])[];
  onSubmit: (data: z.output<T>) => void;
  defaultValues?: Partial<z.input<T>>;
  submitText?: string;
  visibleTags: string[];
}

export function AutoForm<T extends z.ZodObject<any>>(props: AutoFormProps<T>) {
  function getSortedFormFields(schema: z.ZodObject<any>): FieldMetadata[] {
    const shape = schema.shape;

    const fields: FieldMetadata[] = Object.keys(shape).map((key) => {
      const fieldSchema = shape[key];

      const meta = fieldSchema.meta() || {};

      return {
        name: key,
        order: meta.order ?? undefined, // default na konec, pokud order chybí
        label: meta.label || key,
        type: meta.type || "text",
        schema: fieldSchema,
        meta: meta,
      };
    });

    return fields
      .filter(
        (field) =>
          field.order > 0 &&
          majiShodu(field?.meta?.visibleTags, props?.visibleTags),
      )
      .sort((a, b) => a.order - b.order);
  }

  type FormData = z.output<T>;

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    getValues,
    setValue,
    watch,
  } = useForm<FormData>({
    mode: "onTouched",
    resolver: zodResolver(props.schema) as unknown as Resolver<FormData>,
    defaultValues: props.defaultValues as any,
  });

  const setValues = (values: Record<string, unknown>) => {
    Object.entries(values).forEach(([name, value]) => {
      setValue(name as Path<FormData>, value as never);
    });
  };

  const onInvalid = (errors: unknown) => {
    console.error("VALIDACE SELHALA:", errors);
    console.log("AKTUÁLNÍ HODNOTY:", getValues());
  };

  const names = getSortedFormFields(props.schema);

  const shape = props.schema.shape;

  return (
    <>
      <DateProvider>
        <form
          onSubmit={handleSubmit(props.onSubmit, onInvalid)}
          noValidate
          onInvalid={onInvalid}
        >
          <Stack
            spacing={2.5}
            sx={{
              background: "linear-gradient(135deg, #f3f7fa 0%, #c6cfdb 100%)",
            }}
          >
            {props.zobrazitPole.map((name) => {
              const fieldSchema = shape[name];
              return (
                <FormField
                  key={String(name)}
                  label={fieldSchema.meta()?.label!}
                  name={name as Path<z.infer<T>>}
                  schema={fieldSchema as z.ZodType}
                  control={control}
                  error={errors[name]?.message as string | undefined}
                  setValues={setValues}
                  getValues={getValues}
                />
              );
            })}
            <Button
              disabled={!isValid || isSubmitting}
              type="submit"
              variant="contained"
              color="primary"
              sx={{ textTransform: "none" }}
            >
              {props.submitText}
            </Button>
            <Button
              onClick={() => {
                setValues({ obec: "obec" });
              }}
            >
              ulice
            </Button>
            {/* <pre>{JSON.stringify(watch(), null, 2)}</pre> */}
            {/* //zobraz data formulare pro debug
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2">Aktuální hodnoty:</Typography>
              <pre>{JSON.stringify(getValues(), null, 2)}</pre>
            </Box> */}
          </Stack>
          <Stack sx={{ mt: 1 }}>
            {/* {Object.keys(errors).length > 0 && (
              <Box sx={{ color: "red", mt: 1 }}>
                <Typography variant="subtitle2">
                  Prosím opravte následující chyby:
                </Typography>
                <ul>
                  {Object.entries(errors).map(([fieldName, error]) => (
                    <li key={fieldName}>
                      {fieldName}: {String(error?.message ?? "Neznámá chyba")}
                    </li>
                  ))}
                </ul>
              </Box>
            )} */}
          </Stack>
        </form>
      </DateProvider>
    </>
  );
}

interface FormFieldProps {
  name: string;
  label: string;
  schema: z.ZodType;
  control: any;
  error?: string;
  setValues: Function;
  getValues: Function;
}
function FormField({
  name,
  schema,
  control,
  error,
  label,
  getValues,
  setValues,
}: FormFieldProps) {
  let unwrappedSchema = schema;
  if (name === "ulice") {
    let inputType = "text";
    return (
      <Stack direction={"column"}>
        <NaseptavacObceRuian
          callBack={(data: TAddressDetail) => {
            setValues({ obec: data.obec });
            setValues({ obec1: data.obec });
            setValues({
              ulice: `${data.ulice ? data.ulice : ""} ${data.cisloDomovni}`,
            });
            setValues({ smerovacicislo: data.psc });
            setValues({ obecniuradrp: data.orp });
            setValues({ povereny_ou: data.orp });
          }}
        />
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <TextField
              sx={{ mt: 2 }}
              size="small"
              {...field}
              value={field.value ?? ""}
              type={inputType}
              label={label}
              error={!!error}
              helperText={error}
              fullWidth
              slotProps={{
                input: {
                  // Přidání automatické nápovědy pro prohlížeč při emailu
                  autoComplete: inputType === "email" ? "email" : undefined,
                },
              }}
            />
          )}
        />
      </Stack>
    );
  }

  if (name === "skupiny") {
    return (
      <Controller
        name={name}
        control={control}
        rules={{ required: "Vyber město." }}
        render={({ field, fieldState: { error } }) => {
          const selectedCities =
            typeof field.value === "string"
              ? field.value
                  .split(",")
                  .map((city) => city.trim())
                  .filter(Boolean)
              : Array.isArray(field.value)
                ? field.value
                : [];

          return (
            <FormControl fullWidth size="small" error={!!error}>
              <InputLabel id="skupiny-label">Skupiny školení</InputLabel>
              <Select
                {...field}
                labelId="skupiny-label"
                label="Skupiny školení"
                multiple
                value={selectedCities}
                renderValue={(selected) =>
                  Array.isArray(selected) && selected.length > 0
                    ? selected.join(",")
                    : "Vyber skupiny školení"
                }
                onChange={(event) => {
                  const value = event.target.value;
                  const cities = Array.isArray(value)
                    ? value
                    : value.split(",");

                  field.onChange(cities.join(","));
                }}
              >
                {["C+E", "D+E"].map((city) => (
                  <MenuItem key={city} value={city}>
                    <Checkbox
                      checked={selectedCities.includes(city)}
                      size="small"
                    />
                    <ListItemText primary={city} />
                  </MenuItem>
                ))}
              </Select>

              {error?.message && (
                <FormHelperText>{error.message}</FormHelperText>
              )}
            </FormControl>
          );
        }}
      />
    );
  }
  while (
    unwrappedSchema instanceof z.ZodOptional ||
    unwrappedSchema instanceof z.ZodNullable ||
    unwrappedSchema instanceof z.ZodDefault
  ) {
    unwrappedSchema =
      (unwrappedSchema as any)._def.innerType ||
      (unwrappedSchema as any)._def.schema;
  }

  // 1. Boolean -> Checkbox
  if (unwrappedSchema instanceof z.ZodBoolean) {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div>
            <FormControlLabel
              control={<Checkbox {...field} checked={!!field.value} />}
              label={String(label)}
            />
            {error && <FormHelperText error>{error}</FormHelperText>}
          </div>
        )}
      />
    );
  }

  // 2. Number -> TextField (type="number")
  if (unwrappedSchema instanceof z.ZodNumber) {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            size="small"
            {...field}
            type="number"
            label={label}
            error={!!error}
            helperText={error}
            onChange={(e) =>
              field.onChange(
                e.target.value === "" ? "" : Number(e.target.value),
              )
            }
            fullWidth
          />
        )}
      />
    );
  }

  // 3. String -> TextField (text / email / password podle popisu nebo názvu)
  if (unwrappedSchema instanceof z.ZodEmail) {
    let type = "email";

    return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            size="small"
            {...field}
            value={field.value ?? ""}
            type={type}
            label={label}
            error={!!error}
            helperText={error}
            fullWidth
            slotProps={{
              input: {
                autoComplete: "email",
                suppressHydrationWarning: true,
              },
            }}
            sx={(theme) => ({
              "& input:-webkit-autofill": {
                WebkitBoxShadow: `0 0 0 100px ${theme.palette.background.paper} inset`,
                WebkitTextFillColor: theme.palette.text.primary,
                transition: "background-color 5000s ease-in-out 0s",
              },
            })}
          />
        )}
      />
    );
  }

  // String field (s detekcí emailu, hesla apod.)
  if (unwrappedSchema instanceof z.ZodString) {
    let inputType = "text";

    // Detekce emailu ze Zod v4 validátorů (checks)
    const checks = (unwrappedSchema as any)._def.checks || [];
    const isEmail = checks.some((check: any) => check.kind === "email");

    if (isEmail || name.toLowerCase().includes("email")) {
      inputType = "email";
    } else if (name.toLowerCase().includes("password")) {
      inputType = "password";
    }

    return (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            size="small"
            {...field}
            value={field.value ?? ""}
            type={inputType}
            label={label}
            error={!!error}
            helperText={error}
            fullWidth
            slotProps={{
              input: {
                // Přidání automatické nápovědy pro prohlížeč při emailu
                autoComplete: inputType === "email" ? "email" : undefined,
              },
            }}
          />
        )}
      />
    );
  }
  //Datum
  if (unwrappedSchema instanceof z.ZodISODate) {
    return (
      <Controller
        name={name}
        control={control}
        render={({
          field: { onChange, value, ...fieldProps },
          fieldState: { error },
        }) => (
          <DateField
            size="small"
            {...fieldProps}
            label={label}
            // KROK A: MUI DateField potřebuje objekt Dayjs. Pokud je hodnota prázdná, předáme null.
            value={value ? dayjs(value) : null}
            // KROK B: Při změně převedeme Dayjs objekt zpět na ISO string (YYYY-MM-DD) pro Zod schéma
            onChange={(newValue) => {
              if (newValue && dayjs(newValue).isValid()) {
                onChange(dayjs(newValue).format("YYYY-MM-DD"));
              } else {
                onChange(""); // Pokud uživatel hodnotu smaže
              }
            }}
            // Mapování chybových stavů do MUI
            slotProps={{
              textField: {
                error: !!error,
                helperText: error?.message,
                fullWidth: true,
              },
            }}
          />
        )}
      />
    );
  }
  return (
    <Typography color="error" variant="caption">
      Unsupported field type for: {name}
    </Typography>
  );
}

export interface FieldMetadata {
  name: string;
  order: number;
  label?: string;
  type?: string;
  schema: z.ZodObject;
  meta?: any;
}
