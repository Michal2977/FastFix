package com.fastfix.repository;

import com.fastfix.entity.Communication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommunicationRepository extends JpaRepository<Communication,Long> {

    @Query("SELECT c FROM Communication c JOIN FETCH c.sender JOIN FETCH c.recipient WHERE " +
            "(c.sender.id = :userId AND c.recipient.id = :contactId) OR " +
            "(c.sender.id = :contactId AND c.recipient.id = :userId) ORDER BY c.createAt ASC")
    List<Communication> findConversation(@Param("userId") Long userId,@Param("contactId") Long contactId);
}
