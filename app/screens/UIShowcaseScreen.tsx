import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent,
  Input,
  Badge,
  Alert,
  AlertTitle,
  AlertDescription,
  Progress
} from '../components/ui';

export default function UIShowcaseScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>UI Components Showcase</Text>
        
        {/* Buttons */}
        <Card style={styles.section}>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Different button variants and sizes</CardDescription>
          </CardHeader>
          <CardContent>
            <View style={styles.buttonRow}>
              <Button variant="default" size="sm">Default</Button>
              <Button variant="secondary" size="sm">Secondary</Button>
              <Button variant="outline" size="sm">Outline</Button>
            </View>
            <View style={styles.buttonRow}>
              <Button variant="destructive">Destructive</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </View>
            <Button size="lg" loading>Loading Button</Button>
            <Button disabled>Disabled Button</Button>
          </CardContent>
        </Card>

        {/* Inputs */}
        <Card style={styles.section}>
          <CardHeader>
            <CardTitle>Input Fields</CardTitle>
          </CardHeader>
          <CardContent>
            <Input 
              label="Email" 
              placeholder="Enter your email"
              keyboardType="email-address"
            />
            <Input 
              label="Password" 
              placeholder="Enter your password"
              secureTextEntry
            />
            <Input 
              label="Error Example"
              error="This field is required"
              placeholder="Field with error"
            />
            <Input 
              label="Disabled Field"
              placeholder="This is disabled"
              disabled
            />
          </CardContent>
        </Card>

        {/* Badges */}
        <Card style={styles.section}>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
          </CardHeader>
          <CardContent>
            <View style={styles.badgeRow}>
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Danger</Badge>
            </View>
            <View style={styles.badgeRow}>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="outline">Outline</Badge>
            </View>
          </CardContent>
        </Card>

        {/* Progress */}
        <Card style={styles.section}>
          <CardHeader>
            <CardTitle>Progress Indicators</CardTitle>
          </CardHeader>
          <CardContent>
            <Text style={styles.progressLabel}>Default (60%)</Text>
            <Progress value={60} variant="default" />
            
            <Text style={styles.progressLabel}>Success (80%)</Text>
            <Progress value={80} variant="success" />
            
            <Text style={styles.progressLabel}>Warning (45%)</Text>
            <Progress value={45} variant="warning" size="lg" />
            
            <Text style={styles.progressLabel}>Small Size (90%)</Text>
            <Progress value={90} variant="destructive" size="sm" />
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card style={styles.section}>
          <CardHeader>
            <CardTitle>Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <Alert variant="default" title="Information">
              This is a default alert with some information.
            </Alert>
            
            <Alert variant="success" title="Success!">
              Your medication has been successfully scanned.
            </Alert>
            
            <Alert variant="warning" title="Warning">
              Please check the drug interactions before taking this medication.
            </Alert>
            
            <Alert variant="destructive" title="Error">
              Unable to verify this medication. Please try again.
            </Alert>
            
            <Alert variant="info" title="Pregnancy Alert">
              This medication requires special consideration during pregnancy.
            </Alert>
          </CardContent>
        </Card>

        {/* Nested Cards */}
        <Card style={styles.section}>
          <CardHeader>
            <CardTitle>Healthcare Example</CardTitle>
            <CardDescription>Real-world usage example</CardDescription>
          </CardHeader>
          <CardContent>
            <Card style={styles.nestedCard}>
              <CardContent>
                <View style={styles.medicationHeader}>
                  <Text style={styles.medicationName}>Paracetamol 500mg</Text>
                  <Badge variant="success">Safe</Badge>
                </View>
                <Text style={styles.medicationDescription}>
                  Pain relief and fever reduction. Safe during pregnancy.
                </Text>
                <Progress value={75} variant="success" />
                <Text style={styles.progressNote}>Verification: 75% Complete</Text>
              </CardContent>
            </Card>
          </CardContent>
        </Card>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    color: '#1F2937',
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
    marginTop: 12,
    color: '#374151',
  },
  nestedCard: {
    backgroundColor: '#F3F4F6',
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  medicationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  medicationDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  progressNote: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
});