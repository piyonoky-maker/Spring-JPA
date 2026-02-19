package com.example.demo.service;

import com.example.demo.model.Dept;
import com.example.demo.repository.DeptRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Log4j2
@Service
@RequiredArgsConstructor
public class DeptService {
    private final DeptRepository deptRepository;

    // ✅ 중복 PK 방지용: 있으면 지우고 새로 넣기
    @Transactional
    public Dept resetAndCreate(Long deptno, String dname, String loc) {
        if (deptRepository.existsById(deptno)) {
            deptRepository.deleteById(deptno);
        }

        Dept dept = new Dept();
        dept.setDeptno(deptno);
        dept.setDname(dname);
        dept.setLoc(loc);
        //save메서드는 JPA 쿼리메서드가 제공하는 메서드 이름 이다.
        //그래서 따로 선언할 필요가 없다.
        //같은 save메서드를 호출하더라도 어떤 경우는 입력이 어떤 경우에는 수정이 일어남
        //파라미터로 넘어온 값을 가지고 insert가 발생함.
        //수정이 아니고 insert인 이유는 위에서 존재여부를 체크함.
        return deptRepository.save(dept); // INSERT/UPDATE 자동 판단
    }

    // ✅ 조회
    @Transactional(readOnly = true)
    public Dept findOrNull(Long deptno) {
        //select * from dept where deptno =71
        return deptRepository.findById(deptno).orElse(null);
    }

    // ✅ 수정: "찾아서 값 변경" 패턴이 실무에서 가장 흔함
    @Transactional
    public Dept updateDept(Long deptno, String newName, String newLoc) {
        Dept dept = deptRepository.findById(deptno)
                .orElseThrow(() -> new IllegalArgumentException("해당 부서 없음: " + deptno));

        // ✅ Dirty Checking: 트랜잭션 안에서 엔티티 값만 바꾸면 commit 시 UPDATE 됨
        dept.setDname(newName);
        dept.setLoc(newLoc);

        // 보통 save()를 다시 호출하지 않아도 되지만,
        // 훈련생에게는 "저장 개념"이 명확해져서 save를 써도 OK
        // return deptRepository.save(dept);

        return dept; // 커밋 시점에 반영됨
    }

    // ✅ 삭제
    @Transactional
    public void delete(Long deptno) {
        //delete from dept where deptno = ?
        deptRepository.deleteById(deptno);
        //deptRepository.deleteByDname(dname);
    }    
    
}
