import Link from "next/link";

export const Logo = () => {
  return (
    <Link
      href='/'
      className='font-bold text-3xl bg-linear-to-r from-indigo-400 to-cyan-400 text-transparent bg-clip-text cursor-pointer'
    >
      FormFlow
    </Link>
  );
};
