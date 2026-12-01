export const INITIAL_LOGIN_FORM = {
  email: "",
  password: "",
};

export const INITIAL_REGISTER_FORM = {
  email: "",
  name:"",
  password: "",
  verify_password: "",
};
export const INITIAL_STATE_REGISTER_FORM = {
  status: "idle",
  errors: {
    email: [],
    name:[],
    password: [],
    verify_password: [],
    _form: [],
  },
};

export const INITIAL_STATE_LOGIN_FORM = {
  status: "idle",
  errors: {
    email: [],
    password: [],
    _form: [],
  },
};

export const INITIAL_STATE_PROFILE = {
  id: "",
  name: "",
};
