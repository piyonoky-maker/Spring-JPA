package com.example.demo.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
// JPA는 ORM임 -> Java Object를 테이블로 매핑해주는 기술임
@Entity //Dept클래스를 읽어서 MySQL에 테이블 생성함.
@Data //getter/setter
@Table(name="dept") //생략하면 table이름이 Dept가 됨.
public class Dept {
    @Id
    private Long deptno;
    //nullable이 false이면 null허용하지 않음
    //unique가 true이면 유일무이한 값이어야 함.
    @Column(nullable = false, length=50, unique=true)
    private String dname;
    @Column(nullable = false, length=50, unique=false)
    private String loc;
}
