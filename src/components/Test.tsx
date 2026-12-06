import { z } from "zod";

const zTest = z.object({ jmeno: z.string(), prijmeni: z.string() });
type TTest = z.infer<typeof zTest>; // infer

const Test = () => {
  const o1 = { jmeno: "John" } as TTest;
  zTest.parse(o1); // throws error because 'prijmeni' is missing

  try {
    zTest.parse(o1);
  } catch (error) {
    console.error(error);
  }
  return 1;
};
