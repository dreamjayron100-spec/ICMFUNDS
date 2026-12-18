export const loginError = () => false;
export const loginErrorMessage = () => null;

export function startLogin() {
  if (typeof window !== "undefined" && window.location.pathname !== "/") {
    window.location.assign("/");
  }
}
