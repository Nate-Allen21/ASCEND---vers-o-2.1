package br.com.ascend.the_system.repository;

import br.com.ascend.the_system.domain.VaultTransaction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VaultTransactionRepository extends JpaRepository<VaultTransaction, Long> {
}
