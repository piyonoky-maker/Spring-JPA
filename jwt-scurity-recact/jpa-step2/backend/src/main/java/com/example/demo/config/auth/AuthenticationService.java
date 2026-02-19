package com.example.demo.config.auth;

import com.example.demo.config.JwtTokenProvider;
import com.example.demo.dto.MemberLoginDto;
import com.example.demo.model.JwtAuthenticationResponse;
import com.example.demo.model.Member;
import com.example.demo.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import lombok.extern.log4j.Log4j2;

@Log4j2
@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final MemberRepository memberRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final BCryptPasswordEncoder bCryptPasswordEncoder;
    public JwtAuthenticationResponse signin(MemberLoginDto memberLoginDto) {
        log.info("signin");
        Member member = memberRepository.findByEmail(memberLoginDto.getEmail());
        log.info(member);

        if(member == null) {
           throw new BadCredentialsException("이메일이 존재하지 않습니다");
        }
        // 통과시 이메일이 존재함
        boolean ok = bCryptPasswordEncoder.matches(memberLoginDto.getPassword(), member.getPassword());
        if(!ok){
            throw new BadCredentialsException("비밀번호가 맞지 않습니다.");
        }

        Long id = member.getId();
        String username = member.getUsername();
        String role =  member.getRole().toString();
        String email = member.getEmail();
        //TODO - accessToken과 refreshToken 추가
        String accessToken = jwtTokenProvider.createToken(email, role);
        String refreshToken = jwtTokenProvider.createRefreshToken(email, role);
        JwtAuthenticationResponse jaResponse = new JwtAuthenticationResponse();
        jaResponse.setId(id);
        jaResponse.setAccessToken(accessToken);
        jaResponse.setRefreshToken(refreshToken);
        jaResponse.setUsername(username);
        jaResponse.setRole(role);
        jaResponse.setEmail(email);
        return jaResponse;
    }

    public JwtAuthenticationResponse refreshToken(String prefreshToken) {
        String email = jwtTokenProvider.extractEmail(prefreshToken);
        Member rmember = memberRepository.findByEmail(email);
        if(jwtTokenProvider.isTokenValid(prefreshToken, rmember)) {
            String accessToken = jwtTokenProvider.createToken(rmember.getEmail(), rmember.getRole().name());
            String refreshToken = jwtTokenProvider.createRefreshToken(rmember.getEmail(), rmember.getRole().name());
            JwtAuthenticationResponse jaResponse = new JwtAuthenticationResponse();
            jaResponse.setRefreshToken(refreshToken);
            jaResponse.setAccessToken(accessToken);
            jaResponse.setRole(rmember.getRole().name());
            jaResponse.setEmail(rmember.getEmail());
            jaResponse.setUsername(rmember.getUsername());
            jaResponse.setId(rmember.getId());
            return  jaResponse;
        }
        return null;
    }
}
