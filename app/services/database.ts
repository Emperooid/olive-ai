import { Platform } from 'react-native';

// Minimal database service that works on web without SQLite
export class DatabaseService {
  private static instance: DatabaseService;
  private isWeb: boolean = Platform.OS === 'web';

  static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  async initDatabase(): Promise<void> {
    if (this.isWeb) {
      console.log('Running on web platform - localStorage will be used');
      return;
    }
    
    console.log('Running on native platform - database disabled for now');
    // TODO: Re-implement SQLite for native platforms after web issues are resolved
  }

  // Stub methods to prevent errors
  async saveUser(user: any): Promise<void> {
    console.log('saveUser called:', user.email);
  }

  async getUserByEmail(email: string): Promise<any> {
    console.log('getUserByEmail called:', email);
    return null;
  }

  async getUserById(id: string): Promise<any> {
    console.log('getUserById called:', id);
    return null;
  }

  async saveDrug(drug: any): Promise<void> {
    console.log('saveDrug called');
  }

  async getDrugById(id: string): Promise<any> {
    console.log('getDrugById called:', id);
    return null;
  }

  async searchDrugs(query: string): Promise<any[]> {
    console.log('searchDrugs called:', query);
    return [];
  }

  async savePrescription(prescription: any): Promise<void> {
    console.log('savePrescription called');
  }

  async getUserPrescriptions(userId: string): Promise<any[]> {
    console.log('getUserPrescriptions called:', userId);
    return [];
  }

  async saveReminder(reminder: any): Promise<void> {
    console.log('saveReminder called');
  }

  async getUserReminders(userId: string): Promise<any[]> {
    console.log('getUserReminders called:', userId);
    return [];
  }

  async saveSymptomQuery(query: any): Promise<void> {
    console.log('saveSymptomQuery called');
  }

  async getUserSymptomHistory(userId: string): Promise<any[]> {
    console.log('getUserSymptomHistory called:', userId);
    return [];
  }
}

export default DatabaseService;