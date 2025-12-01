import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor(){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.SERVER_JWT_SECRET || 'LMRX9mJ3pX2sD6qYSE7vQzU8h5GfTyVn',
        });
    }

    async validate(payload: any) {
        return { userId: payload.sub, username: payload.username };
    }
}