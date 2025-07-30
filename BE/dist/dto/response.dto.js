"use strict";
// common/dto/response.dto.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseDto = void 0;
class ResponseDto {
    constructor(result, message, data) {
        this.result = result;
        this.message = message;
        this.data = data;
    }
    static success(data, message = 'Success') {
        return new ResponseDto(0, message, data);
    }
    static error(message = 'Error', result = 1) {
        return new ResponseDto(result, message);
    }
}
exports.ResponseDto = ResponseDto;
