package com.fastfix.repository;

import com.fastfix.entity.Materials;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface MaterialsRepository extends JpaRepository<Materials,Long> {

    @Query("SELECT COUNT(m) FROM Materials m WHERE m.deleted = false")
    long countAllMaterials();

    @Query("SELECT COUNT(m) FROM Materials m WHERE m.deleted = true")
    long countAllDeletedMaterials();

    @Query("SELECT m FROM Materials m WHERE m.deleted = false")
    Page<Materials> findAllMaterials(Pageable pageable);

    @Query("SELECT m FROM Materials m WHERE m.deleted = false AND (LOWER(m.name) LIKE LOWER(CONCAT('%', :name , '%')))")
    Page<Materials> searchByName(@Param("name")String name,Pageable pageable);

    @Query("SELECT m FROM Materials m WHERE m.deleted = true")
    Page<Materials> findAllDeletedMaterials(Pageable pageable);

    @Query("SELECT m FROM Materials m WHERE m.deleted = true AND(LOWER(m.name) LIKE LOWER(CONCAT('%', :name,'%')))")
    Page<Materials> searchAllDeletedMaterials(@Param("name")String name,Pageable pageable);

}
