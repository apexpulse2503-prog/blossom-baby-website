import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateFormSubmissionDto } from './create-form-submission.dto';

describe('CreateFormSubmissionDto', () => {
  it('rejects invalid email and unknown country length', async () => {
    const dto = plainToInstance(CreateFormSubmissionDto, {
      email: 'not-an-email',
      country: 'Ukraine',
    });
    const errors = await validate(dto);
    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(['email', 'country']),
    );
  });
});
