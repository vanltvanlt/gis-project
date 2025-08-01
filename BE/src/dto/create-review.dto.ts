// dto/create-review.dto.ts
export class CreateReviewDto {
  restaurant_id: number;
  rating?: number;
  comment?: string;
}
