package com.habibi.talanTest;

public class NotificationFactory {
    public static Notification create(String type){
        if(type.equals("Email")) return  new EmailNotification();
        else if (type.equals("SMS")) return new SmsNotification() ;
        return null;
    }
}
