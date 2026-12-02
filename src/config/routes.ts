export const ROUTES = {
    contacts: '/contacts',
    newContact: '/contacts/new',
    editContactPattern: '/contacts/:id/edit',
    editContact: (id: string) => `/contacts/${id}/edit`,
    about: '/about',
    login: '/login',
    logout: '/logout'
}