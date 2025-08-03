import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'abc123', // Same secret as in auth.module.ts
    });
  }

  async validate(payload: any) {
    // This payload comes from your JWT token
    return { 
      userId: payload.id,
      username: payload.username,
      email: payload.email 
    };
  }
}