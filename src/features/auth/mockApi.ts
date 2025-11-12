export const mockLoginApi  = async (email: string, password: string) =>{
    const response = await fetch("https://691433c5f34a2ff1170eb395.mockapi.io/users")

    const users = await response.json();

    const user = users.find((u: { email: string; password: string }) => u.email === email && u.password === password);
    if(user){
        return user
    }
}
