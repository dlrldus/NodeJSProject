# 로그인 프로세스 동작 흐름 (Logic Flow)

사용자가 홈페이지에 접속하여 로그인을 완료하기까지의 전체 흐름을 설명합니다.

## 1. 홈페이지 접속 (Client Request)
- **행동**: 사용자가 브라우저 주소창에 `http://localhost:3000` 입력
- **처리**:
  1. **NestJS 서버**가 요청을 받습니다.
  2. `src/app.module.ts`에 설정된 `ServeStaticModule`이 작동합니다.
  3. `public/index.html` 파일을 찾아서 브라우저에게 응답으로 보냅니다.
- **결과**: 사용자는 로그인 화면(HTML/CSS)을 보게 됩니다.

## 2. 로그인 시도 (Form Submission)
- **행동**: 사용자가 ID(`testuser2`)와 PW(`testpass`)를 입력하고 "Sign In" 버튼 클릭
- **처리 (Frontend)**:
  1. `public/main.js` 파일의 `handleLogin()` 함수가 실행됩니다.
  2. 브라우저에서 서버의 `POST /auth/login` 주소로 데이터를 보냅니다. (API 요청)

## 3. 서버 인증 처리 (Backend Processing)
서버 내부에서는 다음과 같은 순서로 작업이 일어납니다.

### A. 요청 수신 (`AuthController`)
- 위치: `src/auth/auth.controller.ts`
- 역할: `login()` 메서드가 요청을 받아서 `AuthService`에게 검증을 요청합니다.

### B. 사용자 검증 (`AuthService`)
- 위치: `src/auth/auth.service.ts`
- 역할: `validateUser()` 메서드가 실행됩니다.
  1. `UsersService.findOne()`을 호출하여 **데이터베이스**에서 해당 ID의 유저 정보를 가져옵니다.
  2. `bcrypt.compare()` 함수로 **입력된 비밀번호**와 **DB의 암호화된 비밀번호**가 일치하는지 확인합니다.

### C. 토큰 발급 (`AuthService`)
- 위치: `src/auth/auth.service.ts`
- 역할: 비밀번호가 일치하면 `login()` 메서드에서 **JWT(인증 토큰)** 을 생성(Sign)합니다.

## 4. 응답 및 결과 (Response)
- **처리**: 서버는 생성된 JWT 토큰을 JSON 형태로 브라우저에게 돌려줍니다.
    ```json
    {
      "access_token": "eyJhbGciOiJIUzI1Ni..."
    }
    ```
- **결과 (Frontend)**: `main.js`가 응답을 받아서 "Login Successful!" 알림창을 띄우고, 토큰 내용을 보여줍니다.

---

## 요약 다이어그램
```mermaid
sequenceDiagram
    participant User as 사용자
    participant Browser as 브라우저 (Frontend)
    participant Server as NestJS 서버 (Controller)
    participant Service as 인증/유저 서비스
    participant DB as 데이터베이스 (MySQL)

    User->>Browser: 1. 접속 (localhost:3000)
    Browser->>Server: index.html 요청
    Server-->>Browser: HTML 응답 (로그인 화면)
    
    User->>Browser: 2. ID/PW 입력 후 로그인 클릭
    Browser->>Server: POST /auth/login (ID, PW)
    
    Server->>Service: 3. 유저 검증 요청
    Service->>DB: 유저 정보 조회 (SELECT)
    DB-->>Service: 유저 데이터 반환
    Service->>Service: 4. 비밀번호 비교 (bcrypt)
    
    alt 비밀번호 일치
        Service->>Server: 인증 성공 & 토큰 생성
        Server-->>Browser: 5. JWT 토큰 반환
        Browser-->>User: 로그인 성공 알림
    else 불일치
        Service->>Server: 인증 실패
        Server-->>Browser: 401 Unauthorized
        Browser-->>User: 실패 알림
    end
```
