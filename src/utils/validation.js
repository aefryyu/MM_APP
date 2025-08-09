
export const validateEmail = (email) => {
    if (email.trim) {
        const regex = /^[^\s@]+@[a-z0-9]+\.[a-z0-9]+$/
        return regex.test(email)
    }
    return false
}