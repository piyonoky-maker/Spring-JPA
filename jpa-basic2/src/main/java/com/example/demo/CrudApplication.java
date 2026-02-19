package com.example.demo;

import com.example.demo.model.Dept;
import com.example.demo.repository.DeptRepository;
import com.example.demo.service.DeptService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@RequiredArgsConstructor
public class CrudApplication implements CommandLineRunner {
    private final DeptService deptService;

    public static void main(String[] args) {
        SpringApplication app = new SpringApplication(CrudApplication.class);
        app.setWebApplicationType(WebApplicationType.NONE);//톰캣 없이도 실행이 가능함.
        app.run(args);
    }
    @Override
    public void run(String... args) throws Exception {
// 0) reset + create
        Dept created = deptService.resetAndCreate(71L, "개발1팀", "서울");
        System.out.println("저장 결과: " + created);

        // 1) 조회
        Dept dept1 = deptService.findOrNull(71L);
        System.out.println("조회 dept1: " + dept1);

        Dept dept2 = deptService.findOrNull(72L);
        System.out.println("조회 dept2(없으면 null): " + dept2);

        // 2) 수정
        Dept updated = deptService.updateDept(71L, "수정부서명", "수정지역명");
        System.out.println("수정 후(트랜잭션 커밋 시 반영): " + updated);

        // 3) 삭제
        deptService.delete(71L);
        Dept afterDelete = deptService.findOrNull(71L);
        System.out.println("삭제 후 조회: " + afterDelete);
    }
}
