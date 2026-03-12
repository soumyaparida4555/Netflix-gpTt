


export function handleValidation(email,password)
{
    const isEmail=/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim.test(email);
    const isPassword=/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/gim.test(password);
    if(!isEmail)
    {
        return "invalid email input";
    }
    else if(!isPassword)
    {
       return `password must contain 1 number (0-9)`
          
    }

    return null;

}