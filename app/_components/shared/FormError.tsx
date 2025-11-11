export default function FormError({ children }: { children?: string }) {
  return <p className='text-red-500 text-sm'>{children}</p>;
}
