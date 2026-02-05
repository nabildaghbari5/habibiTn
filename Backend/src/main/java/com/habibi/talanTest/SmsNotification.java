package com.habibi.talanTest;


/**
 * C'est le polumorphise ad_hoc
 * Enffet d'avoir le meme methode mais avec des comportement  différente c-a-d chaque claque implemente le methode avec ca  comportement   spécifique
 */
public class SmsNotification implements Notification{

    @Override
    public void envoyer(String message) {
        System.out.println("SMS" + message);
    }
}
