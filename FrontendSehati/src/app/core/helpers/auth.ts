import { ClaimDto } from "../models/gen/claimDto";
import { User } from "../models/user";

export class AuthHelper {
  public static hasClaims(user: User, claim: ClaimDto | ClaimDto[]): boolean {
    if (!claim || !user)
      return false;

    let claims: ClaimDto[];
    if (!Array.isArray(claim))
      claims = [claim];
    else
      claims = claim;

    for (let i = 0; i < claims.length; i++) {
      let c = claims[i];
      if (!(c.type in user))
        continue;
      if (!Array.isArray(user[c.type])) {
        if (c.value === user[c.type])
          return true;
      } else {
        for (let j = 0; j < user[c.type].length; j++) {
          if (c.value === user[c.type][j])
            return true;
        }
      }
    }

    return false;
  }

  public static isInRoles(user: User, role: string | string[]): boolean {
    if (!role || !user || user.role.length === 0)
      return false;

    let roles: string[];
    if (!Array.isArray(role))
      roles = role.split(',').map(e => e.trim());
    else
      roles = role;

    if (roles.indexOf('all') > -1)
      return true;

    for (let role of roles) {
      if (user.role.indexOf(role) > -1)
        return true;
    }

    return false;
  }
}
