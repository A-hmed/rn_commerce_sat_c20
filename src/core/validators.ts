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

export const validateRequired = (value: string, label: string): string | null =>
    value.trim().length === 0 ? `${label} cannot be empty` : null;

export const validatePhone = (phone: string): string | null => {
    if (phone.trim().length === 0) {
        return "Phone number cannot be empty"
    } else if (!/^01[0125]\d{8}$/.test(phone.trim())) {
        return "Please enter a valid Egyptian mobile number"
    }
    return null;
};
