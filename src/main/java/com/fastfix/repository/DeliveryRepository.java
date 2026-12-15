package com.fastfix.repository;

import com.fastfix.entity.Delivery;
import com.fastfix.entity.DeviceIntake;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface DeliveryRepository extends JpaRepository<Delivery ,Long> {

    @Query("SELECT d FROM Delivery d JOIN FETCH d.materials m WHERE m.id = ?1 ORDER BY d.deliveredAt DESC")
    Page<Delivery> findByMaterialId(@Param("id")Long id, Pageable pageable);


    @Query("SELECT d FROM Delivery d JOIN FETCH d.materials m  JOIN FETCH d.user u WHERE m.id = ?1  AND " +
            "(LOWER(u.firstName) LIKE LOWER(CONCAT('%' , :search, '%')) OR " +
            "LOWER(u.lastName) LIKE LOWER(CONCAT('%' , :search, '%'))" +
            "OR LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%'))" +
            "OR CAST(d.id AS STRING) = :search) ORDER BY d.deliveredAt DESC")
    Page<Delivery> searchMaterial(@Param("id")Long id,@Param("search")String search,Pageable pageable);


}

