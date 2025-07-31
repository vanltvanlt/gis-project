// common/dto/response.dto.ts

export class ResponseDto<T = any> {
  result: number; // 0: success, !=0: lỗi
  data?: T;
  message: string;

  constructor(result: number, message: string, data?: T) {
    this.result = result;
    this.message = message;
    this.data = data;
  }

  static success<T = any>(data?: T, message = 'Success') {
    return new ResponseDto<T>(0, message, data);
  }

  static error(message = 'Error', result = 1) {
    return new ResponseDto(result, message);
  }
}
