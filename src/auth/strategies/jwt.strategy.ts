import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Env } from "../../env.model.js";
import { Payload } from "../models/payload.model.js";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt'){
  constructor(
    private readonly configService: ConfigService<Env>
  ){
    const secret = configService.get('JWT_SECRET', { infer: true});
    if (!secret){
      throw new Error('JWT_SECRET is not set')
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret
    });
  }

  validate(payLoad: Payload){
    return payLoad
  }
}
