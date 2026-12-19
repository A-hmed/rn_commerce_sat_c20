export const validateEmail = (email: string): string | null => {
    if (email.length == 0) {
        return "Email address cannot be empty"
    } else if (email.match(
        /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    )) {
        return null
    } else {
        return "Please enter a valid email";
    }
};

export const validatePassword = (password: string): string | null => {
    if (password.length == 0) {
        return "Password address cannot be empty"
    } else if (password.length < 6) {
        return "Password must be at least 6 characters"
    }
    return null;
};