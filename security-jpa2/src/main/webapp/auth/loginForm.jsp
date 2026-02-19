<%@ page language="java"	contentType="text/html;charset=UTF-8"	pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>로그인 페이지{WEB-INF}</title>
<script>
	const login = (event) => {
		//alert("로그인 호출");
		document.getElementById("f_login").submit();
	}
	const joinForm = (event) => {
		location.href = "/joinForm";
	}	
</script>
</head>
<body>
<h1>로그인 페이지{WEB-INF}</h1>
<h3>username:admin, password:111</h3>
<h3>username:user, password:111</h3>
<h3>username:manager, password:123(manager)</h3>
<h3>username:teacher, password:123(teacher)</h3>
<!-- .loginProcessingUrl("/loginProcess") //3단계 - 로그인처리 테스트 추가분 작성 후
아래 action에 "/loginProcess" 맞추어 준다. 시큐리티가 낚아채서 대신 로그인 진행해줌
어떤과정을 거치냐면 UserDetailsService를 찾게 된다 그리고 Override된 loadUserByUsername을 호출한다
그때 넘어오는 파라미터 username을 가져오게 된다
 -->
<form id="f_login" action="/loginProcess" method="post">
	<!-- 아래에서 name의 username을 다른것으로 사용하면  
	loadUserByUsername(String username)에서 이름을 못받아온다
	해결방법은 SecurityConfig에서 .loginPage("login").usernameParameter("username2")추가해줘야 받아온다
	-->
	<hr>
	<input type="text" name="username" placeholder="Username" /><br>
	<input type="password" name="password" placeholder="Password" /><br>
	<hr>
	<div style="padding-bottom: 4px;"></div>
	<button type="button" onclick="login()">로그인</button>
	<button type="button" onclick="joinForm()">회원가입</button>
</form>
</body>
</html>