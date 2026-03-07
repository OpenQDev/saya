import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function NoDataCard() {
  return (
    <div className="flex justify-center">
      <div className="max-w-3xl w-full">
        <Card className="bg-yellow-50 border-yellow-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-yellow-700">
              No Data Found
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-yellow-600 text-sm">
              No matching results were found. Try broadening your search
              criteria.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
