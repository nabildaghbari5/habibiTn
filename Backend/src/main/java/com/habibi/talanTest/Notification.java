package com.habibi.talanTest;

// led desin patern factory : permet de cree des objts sans exposé la logique de creation

/**
 * c-a-d ont ya plusieur type de notification : EMAIL + SMS
 */
public interface Notification {
    void envoyer(String envoyer);

}
