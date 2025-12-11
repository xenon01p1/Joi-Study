import joi from "joi";

export const gameSchema = joi.object({
    name: joi.string().required(),
    rating: joi.number().required().min(0) 
})
.with('name', 'rating');