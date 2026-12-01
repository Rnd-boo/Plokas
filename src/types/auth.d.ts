export type AuthFormState = {
  status?: string,
  errors?: {
    email?: string[];
    password?: string[];
    name?: string[];
    verify_password?: string[];
    // role?: string[];
    _form?: string[];
  };
};


export type Profile = {
  id?: string;
  name?: string;
};