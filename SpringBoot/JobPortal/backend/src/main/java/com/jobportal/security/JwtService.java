package com.jobportal.security;
import io.jsonwebtoken.*; import io.jsonwebtoken.security.Keys; import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets; import java.security.Key; import java.util.*; import java.util.function.Function;
@Service public class JwtService {
 private static final String SECRET="MyVerySecretKeyForJobPortalApplication2026_JobPortal"; private static final long EXP=86400000;
 private Key key(){return Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));}
 public String generateToken(String email,String role){Map<String,Object> c=new HashMap<>();c.put("role",role);return Jwts.builder().claims(c).subject(email).issuedAt(new Date()).expiration(new Date(System.currentTimeMillis()+EXP)).signWith(key()).compact();}
 private Claims claims(String t){return Jwts.parser().verifyWith((SecretKey) key()).build().parseSignedClaims(t).getPayload();}
 public String extractEmail(String t){return claims(t).getSubject();} public String extractRole(String t){Object r=claims(t).get("role");return r==null?null:r.toString();}
 public boolean isTokenValid(String t){try{claims(t);return true;}catch(Exception e){return false;}}
}
