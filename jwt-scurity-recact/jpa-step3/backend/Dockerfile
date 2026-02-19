#1. 베이스 이미지 선택(jdk21)
FROM eclipse-temurin:21-jdk
#2. 앱 JAR파일 복사
COPY build/libs/*SNAPSHOT.jar app.jar
#3. 컨테이너 실행 명령문 - 배열 -> java -jar /app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]