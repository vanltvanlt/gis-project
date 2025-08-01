import { ApiProperty } from '@nestjs/swagger';

export class CreateReviewDto {
  @ApiProperty({
    example: 1,
    description: 'ID của nhà hàng được đánh giá',
  })
  restaurant_id: number;

  @ApiProperty({
    example: 4.5,
    description: 'Điểm đánh giá (từ 0.0 đến 5.0)',
    minimum: 0,
    maximum: 5,
  })
  rating: number;

  @ApiProperty({
    example: 'Quán ăn sạch sẽ, phục vụ nhiệt tình',
    description: 'Nội dung đánh giá',
  })
  comment: string;
}

