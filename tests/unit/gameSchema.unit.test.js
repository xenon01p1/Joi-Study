import { gameSchema } from "../../schema/gameSchema";

test("fails when name is missing", () => {
  const { error } = gameSchema.validate({ rating: 0 });
  expect(error).toBeTruthy();
});

test("passes when data is correct", () => {
  const { error, value } = gameSchema.validate({
    name: "Black Myth Wukong",
    rating: 0
  });

  expect(error).toBeUndefined();
  expect(value.name).toBe("Black Myth Wukong");
});
