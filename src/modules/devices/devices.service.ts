import * as repo from './devices.repository';
import { Device, RegisterDeviceInput, UpdateDeviceInput } from './devices.types';

export async function registerDevice(
  userId: string,
  input: RegisterDeviceInput
): Promise<Device> {
  return repo.registerDevice(userId, input);
}

export async function getDevices(userId: string): Promise<Device[]> {
  return repo.getDevices(userId);
}

export async function getActiveDevices(userId: string): Promise<Device[]> {
  return repo.getActiveDevices(userId);
}

export async function updateDevice(
  deviceId: string,
  userId: string,
  input: UpdateDeviceInput
): Promise<Device> {
  return repo.updateDevice(deviceId, userId, input);
}

export async function deactivateDevice(deviceId: string, userId: string): Promise<void> {
  return repo.deactivateDevice(deviceId, userId);
}

export async function deleteDevice(deviceId: string, userId: string): Promise<void> {
  return repo.deleteDevice(deviceId, userId);
}

export async function updateLastUsed(deviceToken: string): Promise<void> {
  return repo.updateLastUsed(deviceToken);
}

export async function getDeviceTokensForUser(userId: string): Promise<string[]> {
  return repo.getDeviceTokensForUser(userId);
}