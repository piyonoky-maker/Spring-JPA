package com.example.demo;

import com.example.demo.model.Dept;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.EntityTransaction;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
//final 필드를 생성자 객체 주입으로 자동 생성함.
@RequiredArgsConstructor
public class JpaBasic1Application implements CommandLineRunner {
	//EntityManager를 생성하기 - 애플리케이션에 1개만 관리됨
	//스프링 부트가 JPA설정을 기반으로 자동 구성해서 주입해줌.
	private final EntityManagerFactory emf;
	public static void main(String[] args) {
		//아래 코드가 있으면 웹앱이므로 톰캣이 같이 기동함.
		//SpringApplication.run(JpaBasic1Application.class, args);
		SpringApplication app = new SpringApplication(JpaBasic1Application.class);
		//내장 톰캣서버를 기동하지 않음.
		//스프링 컨테이너만 띄운 뒤 CommandLineRunner.run()자동 실행
		app.setWebApplicationType(WebApplicationType.NONE);
		app.run(args);
	}
	@Override
	public void run(String... args) throws Exception {
		EntityManager em = emf.createEntityManager();
		EntityTransaction tx = em.getTransaction();
		System.out.println("emf : "+ emf);
		System.out.println("em : "+ em);

		Dept dept = new Dept();
		dept.setDeptno(51);
		dept.setDname("개발부");
		dept.setLoc("부산");
		tx.begin();//트랜잭션 시작
		//1.저장
		em.persist(dept);
		//2.조회
		Dept dept1 = em.find(Dept.class, 51);
		System.out.println("dept1 : "+dept1);
		//3. 수정
		dept.setDname("운영부");
		dept.setLoc("서울");
		tx.commit();//트랜잭션 종료
		Dept dept2 = em.find(Dept.class, 51);
		System.out.println("dept2 : "+dept2);
		//4. 삭제
		tx.begin();//삭제처리를 위한 새로운 트랜잭션을 시작
		em.remove(dept);// EntityManager에 저장된 Dept정보 삭제
		tx.commit();
		Dept dept3 = em.find(Dept.class, 51);
		System.out.println("dept3 : "+dept3);

		if(em.isOpen()){
			em.close();
		}
	}
}
