'use client';
import FormError from '@/app/_components/shared/FormError';
import { createQuery } from '@/lib/actions/contact.actions';
import { useTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { SubmitHandler, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

export default function ContactUsForm() {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormInputsType>({
    // defaultValues: {
    //   fullName: 'Abhijit Karmakar',
    //   companyName: 'XYZ Company',
    //   phone: '+1234567890',
    //   email: 'akarmakar846@gmail.com',
    //   subject: 'Inquiry about your services and pricing',
    //   message:
    //     'Hi, I am interested in your services. Can you please provide me with more information?',
    // },
  });
  const onSubmit: SubmitHandler<FormInputsType> = async (
    data: FormInputsType
  ) => {
    // console.log(data);
    const formData = new FormData();
    formData.append('fullName', data.fullName);
    formData.append('companyName', data.companyName);
    formData.append('phone', data.phone);
    formData.append('email', data.email);
    formData.append('subject', data.subject);
    formData.append('message', data.message);

    // console.log('', Object.fromEntries(formData.entries()));

    startTransition(async () => {
      const response = await createQuery(formData);
      if (response === 'success') {
        toast.success('Succesfully sent your query.', {
          icon: '✅',
          duration: 5000,
          position: 'top-right',
        });
      } else {
        toast.error('Failed to send the message.', {
          icon: '❌',
          duration: 5000,
          position: 'bottom-right',
        });
      }

      reset();
    });
  };

  return (
    <div className='p-8 bg-stone-900'>
      <div className={'grid gap-y-4'}>
        <span
          className={
            'uppercase text-orange-600 text-sm md:textbase lg:text-lg font-semibold'
          }>
          Send us a message
        </span>
        <h3 className='text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-stone-100 font-bold'>
          We&apos;re here to help.
        </h3>
        <p className='text-base md:text-lg lg:text-xl font-semibold text-stone-100'>
          We are here to help you with any queries you have. We will get back to
          you as soon as possible.
        </p>
      </div>

      <hr className='border-stone-100 my-4' />
      <form onSubmit={handleSubmit(onSubmit)} className='grid gap-y-4'>
        <div className={'grid grid-cols-1 gap-y-4 md:grid-cols-2 md:gap-x-2'}>
          <div>
            <label
              htmlFor='fullName'
              className='text-sm text-white font-semibold block mb-2'>
              Your Name
            </label>
            <input
              id='fullName'
              type='text'
              placeholder='full name'
              autoComplete='name'
              className='w-full rounded-md py-2.5 px-4 border text-sm outline-secondary-800'
              {...register('fullName', {
                required: 'This field is required',
              })}
            />
            {errors.fullName && (
              <FormError>{errors.fullName.message}</FormError>
            )}
          </div>
          <div>
            <label
              htmlFor='companyName'
              className='text-sm text-white font-semibold block mb-2'>
              Your Company
            </label>
            <input
              id='companyName'
              type='text'
              placeholder='company name'
              autoComplete='organization'
              className='w-full rounded-md py-2.5 px-4 border text-sm outline-secondary-800'
              {...register('companyName', {
                required: 'This field is required',
              })}
            />
            {errors.companyName && (
              <FormError>{errors.companyName.message}</FormError>
            )}
          </div>
        </div>

        <div className={'grid grid-cols-1 gap-y-4 md:grid-cols-2 md:gap-x-2'}>
          <div>
            <label
              htmlFor='phone'
              className='text-sm text-white font-semibold block mb-2'>
              Your Phone
            </label>
            <input
              id='phone'
              type='tel'
              placeholder='Phone'
              autoComplete='tel-national'
              className='w-full rounded-md py-2.5 px-4 border text-sm outline-secondary-800'
              {...register('phone', {
                validate: (value) => {
                  const phoneRegex =
                    /^[+]?[0-9]{1,4}[\s-]?[0-9]{1,3}[\s-]?[0-9]{1,4}$/;
                  return phoneRegex.test(value) || 'Invalid phone number';
                },
              })}
            />
            {errors.phone && <FormError>{errors.phone.message}</FormError>}
          </div>
          <div>
            <label
              htmlFor='email'
              className='text-sm text-white font-semibold block mb-2'>
              Your Email
            </label>
            <input
              id='email'
              type='email'
              placeholder='Email'
              autoComplete='email'
              className='w-full rounded-md py-2.5 px-4 border text-sm outline-secondary-800'
              {...register('email', {
                required: 'This field is required',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: 'Invalid email address',
                },
              })}
            />
            {errors.email && <FormError>{errors.email.message}</FormError>}
          </div>
        </div>

        <div>
          <label
            htmlFor='subject'
            className='text-sm text-white font-semibold block mb-2'>
            Subject
          </label>
          <input
            id='subject'
            type='text'
            placeholder='Subject'
            autoComplete='off'
            className='w-full rounded-md py-2.5 px-4 border text-sm outline-secondary-800'
            {...register('subject', {
              required: 'This field is required',
            })}
          />
          {errors.subject && <FormError>{errors.subject.message}</FormError>}
        </div>
        <div>
          <label
            htmlFor='message'
            className='text-sm text-white font-semibold block mb-2'>
            Message
          </label>
          <textarea
            id='message'
            placeholder='Message'
            rows={6}
            className='w-full rounded-md resize-none px-4 border text-sm pt-2.5 outline-secondary-500'
            {...register('message', {
              required: 'This field is required',
            })}></textarea>
          {errors.message && <FormError>{errors.message.message}</FormError>}
        </div>
        <button
          disabled={isPending}
          type='submit'
          className='text-white bg-secondary-900 hover:bg-secondary-800 font-semibold rounded-md text-sm px-4 py-3 w-full disabled:bg-secondary-300'>
          {isPending ? 'Sending' : 'Send'}
        </button>
        {/* <SubmitButton /> */}
      </form>
    </div>
  );
}

function SubmitButton() {
  const status = useFormStatus();

  return (
    <button
      type='submit'
      disabled={status.pending}
      className='text-white bg-secondary-900 hover:bg-secondary-800 font-semibold rounded-md text-sm px-4 py-3 w-full disabled:bg-secondary-500'>
      {status.pending ? 'Sending' : 'Send'}
    </button>
  );
}
