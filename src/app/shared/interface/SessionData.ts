import { UserData } from "./UserData";

export class SessionData{
  token?:string;
  userLogin?:UserData;
  roles?:string[];
  isLoggedIn: boolean = false;
}
