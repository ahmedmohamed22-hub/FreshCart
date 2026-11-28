import { FaFacebook } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Button } from '@/components/ui/button';

export default function SocialLogin() {
  return (
    <div className="mt-6 space-y-3">
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full cursor-pointer rounded-md border-gray-200 text-sm font-medium text-slate-700 hover:bg-gray-50"
      >
        <FcGoogle size={18} /> Continue with Google
      </Button>
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full cursor-pointer rounded-md border-gray-200 text-sm font-medium text-slate-700 hover:bg-gray-50"
      >
        <FaFacebook size={18} className="text-blue-600" /> Continue with
        Facebook
      </Button>
    </div>
  );
}
