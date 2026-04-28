
import { RoleEnum } from "../../DB/model/User.models";


export const endpoint={
profile:[RoleEnum.user,RoleEnum.admin],
dashhbord:[RoleEnum.admin,RoleEnum.superAdmin]
}