package com.habibi.service;


import com.habibi.exception.NotFoundException;
import org.springframework.data.domain.Page;

import java.util.List;

public interface BaseService<T , ID> {
    T create(T dto);
    T update(ID id, T dto) throws NotFoundException;
    T findById(ID id) throws NotFoundException;
    List<T> findAll();
    Page<T> findPage(int pageSize, int pageNumber);
    void delete(ID id) throws NotFoundException;

}
