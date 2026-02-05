package com.habibi.talanTest;

import org.aspectj.bridge.IMessage;

public class EmailNotification  implements Notification{

    @Override
    public void envoyer(String message) {
        System.out.println("Email" + message);
    }
}
