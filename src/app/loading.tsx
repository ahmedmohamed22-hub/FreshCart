import { MoonLoader } from 'react-spinners';

export default function Loading() {
  return (
    <div className="h-screen flex justify-center items-center">
      <MoonLoader color="#36d7b7" />
    </div>
  );
}
