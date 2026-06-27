export interface UserType {
  _id: string;
  fullName: string;
  email: string;
  phoneNo: string;
  skills: string[];
  experience: number;
  role: string;
  portfolio: string;
  isVerified: boolean;
  profilePicture: {
    publicId: string;
    url: string;
  };
  ratings: {
    totalRatings: number;
    totalReviews: number;
    averageRating: number;
  };
}
