package com.fastfix.repository;

import com.fastfix.entity.DeviceIntake;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceIntakeRepository extends JpaRepository<DeviceIntake,Long> {


    @Query(value = "SELECT d FROM DeviceIntake d JOIN FETCH d.device   " +
            " JOIN FETCH d.customer c WHERE d.deleted = false  ORDER BY d.createAt DESC "
    ,countQuery = "SELECT COUNT(d) FROM DeviceIntake d WHERE d.deleted = false AND " +
            " d.deviceStatus IN('ACCEPTED','IN_PROGRESS','COMPLETED','CLOSED')")
    Page<DeviceIntake> findAllWithDevice(Pageable pageable);

    @Query(value = "SELECT d FROM DeviceIntake d JOIN FETCH d.device JOIN FETCH d.customer WHERE d.deleted = true " +
            "ORDER BY d.createAt DESC",countQuery = "SELECT COUNT(d) FROM DeviceIntake d")
    Page<DeviceIntake> findAllSoftDeletedOrders(Pageable pageable);

    @Query("SELECT COUNT(d) FROM DeviceIntake d WHERE d.deleted = true")
    long countAllSoftDeletedOrders();

    @Query("SELECT d FROM DeviceIntake d JOIN d.customer c WHERE d.deleted = true AND " +
            "(LOWER(c.customerFirstName) LIKE LOWER(CONCAT('%', :search , '%')) OR " +
            "CAST (d.id AS string) = :search)")
    Page<DeviceIntake> searchAllSoftDeletedOrders(@Param("search")String search,Pageable pageable);

    @Query(value = "SELECT d FROM DeviceIntake d JOIN FETCH d.device JOIN FETCH d.customer WHERE d.deleted = false AND " +
            " d.deviceStatus = 'ACCEPTED' " +
            " ORDER BY d.createAt DESC ",countQuery = "SELECT COUNT(d) FROM DeviceIntake d  WHERE" +
            " d.deleted = false AND  d.deviceStatus ='ACCEPTED'")
    Page<DeviceIntake> findAllDeviceIntakeAccepted(Pageable pageable);

    @Query("SELECT d FROM DeviceIntake d JOIN d.customer c WHERE d.deleted = false AND  d.deviceStatus = 'ACCEPTED' AND " +
            "(LOWER(c.customerFirstName) LIKE LOWER (CONCAT('%', :search , '%'))" +
            "OR CAST (d.id AS string) = :search)")
    Page<DeviceIntake> searchAllAcceptedOrders(@Param("search")String search,Pageable pageable);

    @Query("SELECT COUNT(d) FROM DeviceIntake d WHERE d.deleted = false AND  d.deviceStatus = 'ACCEPTED'")
    long countAcceptedOrders();

    @Query(value = "SELECT d FROM DeviceIntake d JOIN FETCH d.device JOIN FETCH d.customer " +
            "WHERE d.deleted = false AND d.deviceStatus = 'CLOSED' ORDER BY d.createAt DESC"
    ,countQuery = "SELECT COUNT(d) FROM DeviceIntake d WHERE d.deviceStatus = 'CLOSED'")
    Page<DeviceIntake> findAllClosedOrders(Pageable pageable);

    @Query("SELECT d FROM DeviceIntake d JOIN d.customer c WHERE d.deleted = false AND  d.deviceStatus = 'CLOSED' AND " +
            "(LOWER(c.customerFirstName) LIKE LOWER (CONCAT('%', :search , '%'))" +
            "OR CAST (d.id AS string) = :search)")
    Page<DeviceIntake> searchAllClosedOrders(@Param("search")String search,Pageable pageable);

    @Query( value = "SELECT d FROM DeviceIntake d JOIN FETCH d.device JOIN FETCH d.customer WHERE d.deviceStatus = 'IN_PROGRESS'" +
            "ORDER BY d.createAt DESC",countQuery = "SELECT COUNT(d) FROM DeviceIntake d WHERE d.deviceStatus = 'IN_PROGRESS'")
    Page<DeviceIntake> findAllDeviceIntakeInProgress(Pageable pageable);

    @Query("SELECT d FROM DeviceIntake d JOIN d.customer c WHERE d.deviceStatus = 'IN_PROGRESS'" +
            "AND (LOWER(c.customerFirstName) LIKE LOWER(CONCAT('%', :search , '%'))" +
            "OR CAST(d.id AS string) = :search)")
    Page<DeviceIntake> searchAllDeviceIntakeInProgress(@Param("search")String search,Pageable pageable);

    @Query( value = "SELECT d FROM DeviceIntake d JOIN FETCH d.device JOIN FETCH d.customer WHERE d.deviceStatus = 'COMPLETED'" +
            "ORDER BY d.createAt DESC",countQuery = "SELECT COUNT(d) FROM DeviceIntake d WHERE d.deviceStatus = 'COMPLETED'")
    Page<DeviceIntake> findAllDeviceIntakeCompleted(Pageable pageable);

    @Query("SELECT d FROM DeviceIntake d JOIN d.customer c WHERE d.deviceStatus = 'COMPLETED' AND " +
            "(LOWER(c.customerFirstName) LIKE LOWER(CONCAT('%', :search ,'%'))" +
            "OR CAST(d.id AS string) = :search)")
    Page<DeviceIntake> searchAllDeviceIntakeCompletedOrders(@Param("search")String search,Pageable pageable);


    @Query("SELECT d FROM DeviceIntake d JOIN d.customer c WHERE d.deleted = false AND  (LOWER(c.customerFirstName)" +
            " LIKE LOWER(CONCAT('%', :search,'%'))" +
            "OR CAST(d.id AS string) = :search OR CAST(d.deviceStatus AS string) = UPPER(:search))")
    Page<DeviceIntake> searchAllOrders(@Param("search")String search,Pageable pageable);




    @Query("SELECT COUNT(d) FROM DeviceIntake d WHERE d.deviceStatus = 'IN_PROGRESS'")
    long countInProgressOrders();

    @Query("SELECT COUNT(d) FROM DeviceIntake d WHERE d.deviceStatus = 'COMPLETED'")
    long countCompletedOrders();

    @Query("SELECT COUNT(d) FROM DeviceIntake d WHERE d.deleted = false AND " +
            "d.deviceStatus IN ('COMPLETED','ACCEPTED','IN_PROGRESS','CLOSED')")
    long countAllOrders();

    @Query("SELECT COUNT(d) FROM DeviceIntake d WHERE d.deleted = false AND d.deviceStatus = 'CLOSED'")
    long countAllClosedOrders();






}
