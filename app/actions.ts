
'use server'

import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2, { message: "성함은 2자 이상이어야 합니다." }),
  phone: z.string().min(10, { message: "유효한 연락처를 입력해주세요." }),
  job: z.string(),
  interest: z.string().optional(),
  time: z.string().optional(),
});

export async function submitContact(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    job: formData.get('job'),
    interest: formData.get('interest'),
    time: formData.get('time'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  try {
    // TODO: 데이터베이스에 저장하거나 이메일로 전송하는 로직을 추가합니다.
    console.log('문의 데이터:', validatedFields.data);
    return { message: 'Success' };
  } catch (error) {
    return {
      message: '데이터 저장에 실패했습니다.',
    }
  }
}
