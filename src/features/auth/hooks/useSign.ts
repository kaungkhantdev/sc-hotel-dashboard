import { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { emailSchema } from '@/utils/helpers/validations';
import { useNavigate } from 'react-router';
import { AuthContext } from '@/contexts';
import { authApiService } from '../services/authApiService';
import { userApiService } from '@/features/user/services/userApiService';
import type { User } from '@/features/user/type';


const schema = z.object({
    email: emailSchema,
    password: z.string(),
});

const useSignin = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof schema>>({
            resolver: zodResolver(schema),
        });

    // Initialize state and context
    const [data, setData] = useState<z.infer<typeof schema>>();

    // Use navigate for redirection
    const navigate = useNavigate();

    // Access the AuthContext to set the authenticated user
    const { setAuthenticatedUser } = useContext(AuthContext);

    const onSubmit = async (data: z.infer<typeof schema>) => {
        console.log(data.email, data.password);
        const result = await authApiService.login(data.email, data.password);
        
        console.log('submit result', result);
         if (result && result.data) {
            const userResponse = await userApiService.getUser();
            console.log(userResponse.data);
            if (userResponse.data) {
                setAuthenticatedUser(userResponse.data as unknown as User);
            }
            navigate('/account/profile');
        }
    };

    return { register, handleSubmit, data, setData, formState: { errors }, onSubmit };
}

export default useSignin;