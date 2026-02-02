import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { FormTenant } from "./form";
import userEvent from '@testing-library/user-event';

describe("Probar formulario de tenants", () => {

    const renderComponent = () => render(<FormTenant />);

    it("Debe renderizar el formulario", async () => {
        renderComponent();

        const btnSubmit = await screen.getByTestId("test-btn-submit")
        expect(btnSubmit).toBeInTheDocument()
    })

    it("Debe tener un numero de identificacion de al menos 5 caracteres", async () => {
        const user = userEvent.setup()
        renderComponent();

        const tenantNameInput = await screen.getByTestId("tenantName")
        const btnSubmit = await screen.getByTestId("test-btn-submit")

        await user.type(tenantNameInput, "1245")
        fireEvent.blur(tenantNameInput)
        await user.click(btnSubmit)

        await waitFor(() => {
            expect(screen.getByText(/5 caracteres/i)).toBeInTheDocument()
        })
    })

});