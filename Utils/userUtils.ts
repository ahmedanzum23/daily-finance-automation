import fs from 'fs';
import path from 'path';

export interface UserModel {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    phoneNumber?: string;
    address?: string;
    userId?: string;
    [key: string]: any;
}

const filePath = path.resolve("Utils/userData.json");

export function getLatestUser(): UserModel {
    const users: UserModel[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return users[users.length - 1];
}

export function updateLatestUserPassword(newPassword: string): void {
    const users: UserModel[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    users[users.length - 1].password = newPassword;
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');
}

export function updateLatestUserEmail(newEmail: string): void {
    const users: UserModel[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    users[users.length - 1].email = newEmail;
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');
}

export function getLatestUserId(): string {
    const latestUser = getLatestUser();
    if (!latestUser || !latestUser.userId) {
        throw new Error("No valid userId found in latest user entry");
    }
    return latestUser.userId;
}

export function removeLatestUserFromFile(): void {
    const users: UserModel[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    if (users.length > 0) {
        users.pop(); // Remove last user
        fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');
        console.log(" Latest user removed from local file.");
    } else {
        console.warn(" No users found in file to remove.");
    }
}