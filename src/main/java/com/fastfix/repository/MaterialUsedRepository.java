package com.fastfix.repository;

import com.fastfix.entity.MaterialUsed;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MaterialUsedRepository extends JpaRepository<MaterialUsed,Long> {
}
