import { describe, it, vi, expect }  from 'vitest'
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import FormLogin from './login'
import { IUserLogin } from '@/contracts/users.interface';

describe('Should do login', () => {

    const userDTO:IUserLogin = {
        email: 'admin@gmail.com',
        password: '123456'
    }
    const onProcess = vi.fn()
    const renderComponent = (loading: boolean) => render(<FormLogin action="CREATE" userLogin={userDTO} onProcess={onProcess} loading={loading} />);

    it('Should render login component', () => {
        renderComponent(false)

        expect(screen.getByRole('button')).toBeInTheDocument();
    }) 
    
    it('Should login to into page if user is authenticated', async () => {
        const user = userEvent.setup()
        renderComponent(false)

        const emailInput = screen.getByTestId('email');
        const passwordInput = screen.getByTestId('password');

        await user.clear(emailInput);
        await user.type(emailInput, userDTO.email)

        await user.clear(passwordInput);
        await user.type(passwordInput, userDTO.password)

        await user.click(screen.getByRole('button'))

        await waitFor(() => {
            expect(onProcess).toHaveBeenCalledWith(
                expect.objectContaining(userDTO)
            )
        }, { timeout: 2000 });

    })

});