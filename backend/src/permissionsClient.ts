export class PermissionsClient {
  async attemptBurnDecryptEmailCredits(_n: number, _userId: string) {
    return true;
  }

  async burnDecryptEmailCredits(_n: number, _userId: string) {}

  async attemptBurnSearchCredits(_n: number, _userId: string) {
    return true;
  }

  async attemptBurnCSVDownloadCredits(_n: number, _userId: string) {
    return true;
  }
}
